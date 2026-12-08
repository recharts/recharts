import{R as t}from"./iframe-CN1AN5LN.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-vCX8Ovof.js";import{R as l}from"./zIndexSlice-u05u7zAi.js";import{C as x}from"./ComposedChart-QYUkvKVr.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-D9FtC-kk.js";import{L as a}from"./Line-CzEz9jru.js";import{X as c}from"./XAxis-Dzr83kff.js";import{T as g}from"./Tooltip-VO54Hrkc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch6fsWyB.js";import"./get-cmkoey9f.js";import"./Label-CC56Cfht.js";import"./Text-Cd0WE1dY.js";import"./ZIndexLayer-XpVD8vUr.js";import"./index-BFxi70_K.js";import"./index-ChjBmVAs.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-COjKdOB9.js";import"./redux-toolkit.esm-_krlryYS.js";import"./axisSelectors-DFZHyQN7.js";import"./diverging-Bz2NuVzq.js";import"./CartesianAxis-BQzs2wYB.js";import"./Layer-1pa3JOrD.js";import"./types-BfiIc7IO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DMvQ_UGh.js";import"./index-Bsl33Ncu.js";import"./index-Bj72rJ_c.js";import"./RechartsWrapper-caiRhx8t.js";import"./index-P2TJPk7Q.js";import"./fillDefinitions-DFshyZ7S.js";import"./CartesianChart-BObbz6e9.js";import"./chartDataContext-CpduDtRM.js";import"./CategoricalChart-DC0axVxv.js";import"./dataEntryStyles-B8XGJmY0.js";import"./Rectangle-D6Scz5M2.js";import"./useAnimationId-DxH4j14V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B6RjXd91.js";import"./tooltipContext-CSw4J4n-.js";import"./ErrorBarContext-F95h76mJ.js";import"./activeStyles-BEuBhzNv.js";import"./SetGraphicalItem-DGfsJQNT.js";import"./getZIndexFromUnknown-DqZbnhwk.js";import"./useEffectiveDataKey-BFlRa3ST.js";import"./useZoomAwareAnimation-lyJfk_DZ.js";import"./omit-D0xJ87rg.js";import"./isArguments-CNxgmk--.js";import"./getRadiusAndStrokeWidthFromDot-BdizvSjK.js";import"./Curve-Bh5SvVJ_.js";import"./step-i3WELPvP.js";import"./path-BBMZd4YL.js";import"./ActivePoints-wgwxYNpa.js";import"./Dot-LQhQZO0W.js";import"./Symbols-ej7CR3Yu.js";import"./symbol-Cd5H_P5H.js";import"./getUniqPayload-BUFiq9-u.js";import"./uniqBy-BBVJFqFT.js";import"./iteratee-Oyo2IXsm.js";import"./Cross-Bc7GYdSP.js";import"./Sector-O7hSJXH6.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
