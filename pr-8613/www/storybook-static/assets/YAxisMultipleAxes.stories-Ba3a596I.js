import{R as t}from"./iframe-907sNDU3.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Btq3stgF.js";import{R as l}from"./zIndexSlice-DTE8LQG9.js";import{C as x}from"./ComposedChart-BnyIQx48.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-PqVsCNR_.js";import{L as a}from"./Line-CbmvxsIF.js";import{X as c}from"./XAxis-CTiE_ZSR.js";import{T as g}from"./Tooltip-BZYQgZ31.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQb9KGf3.js";import"./get-DkFe6FfX.js";import"./Label-9CNaZkAj.js";import"./Text-CnNhVp3y.js";import"./ZIndexLayer-CZq6WDEc.js";import"./index-BlWQy6yo.js";import"./index-CZU1cPyU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D3I2qHH8.js";import"./redux-toolkit.esm-sp_fJ8Ch.js";import"./axisSelectors-4tlX4jnB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BivoNhED.js";import"./tags-1ets24TJ.js";import"./Layer-DfzB-Kw2.js";import"./types-DsI446lN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-lkVVqiio.js";import"./index-DriHLeXy.js";import"./index-Cjw6Hrwz.js";import"./RechartsWrapper-aictW2A6.js";import"./index-V8yZtY5H.js";import"./fillDefinitions-DAC8CP0o.js";import"./CartesianChart-D5he_Zwi.js";import"./chartDataContext-CmnNcfq0.js";import"./CategoricalChart-DYhRUe23.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BKPioIpT.js";import"./Rectangle-S1VtU6V4.js";import"./useAnimationId-DFAIO_wb.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C1IId3bt.js";import"./tooltipContext-CZnRs8Hv.js";import"./ErrorBarContext-BTw0jOXC.js";import"./activeStyles-2pGNI3-Q.js";import"./SetGraphicalItem-CLALsfBx.js";import"./getZIndexFromUnknown-DzvXy7Cl.js";import"./useEffectiveDataKey-Df9Y4xW6.js";import"./getMaxDotSize-C-dUja52.js";import"./Curve-Dt4WU97W.js";import"./step-dp0Z0TS0.js";import"./path-BBMZd4YL.js";import"./ActivePoints-UR00BXgB.js";import"./Dot-5HkX5HKI.js";import"./Symbols-C7BzPTwE.js";import"./symbol-CulpO1Q5.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-hm5SIaET.js";import"./Sector-LBc1p1a2.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
