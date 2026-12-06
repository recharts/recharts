import{R as t}from"./iframe-P4KFXABU.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-nPe1qvGz.js";import{R as l}from"./zIndexSlice-BXhKp_Ai.js";import{C as x}from"./ComposedChart-DqJsu2Az.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CQgRQDiO.js";import{L as a}from"./Line-zxXBBNAL.js";import{X as c}from"./XAxis-D8SNrmJe.js";import{T as g}from"./Tooltip-Pc2jlUDA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Crdbdo9h.js";import"./get-cmkoey9f.js";import"./Label-DFf3c-vi.js";import"./Text-DY177FJw.js";import"./ZIndexLayer-CjU9s5Xr.js";import"./index-CmkoR7Yc.js";import"./index-O6jbeajV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DnZpyA9f.js";import"./redux-toolkit.esm-9SsREWPw.js";import"./axisSelectors-BFvAv0q1.js";import"./diverging-CjLlI7hZ.js";import"./CartesianAxis-Brxha9vl.js";import"./Layer-1EpWe9ie.js";import"./types-BAdQdgLE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-RvU1PIZ8.js";import"./index-6HbXqLvn.js";import"./index-BHkoo-9_.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-_yCqroiB.js";import"./index-DlATTI91.js";import"./fillDefinitions-Beg8v_fb.js";import"./CartesianChart-Ds8I_08r.js";import"./chartDataContext-DKtHIiQW.js";import"./CategoricalChart-B1i_Zoj3.js";import"./dataEntryStyles-CYmo1HFg.js";import"./Rectangle-mOnl9Qas.js";import"./useAnimationId-TVlUsCGS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-4GSwBK5N.js";import"./tooltipContext-DKSyHe4i.js";import"./ErrorBarContext-Cm-nBs0u.js";import"./activeStyles-B0Y4zwN8.js";import"./SetGraphicalItem-Gb8nOyAj.js";import"./getZIndexFromUnknown-BE59wx_5.js";import"./useEffectiveDataKey-wMwORz4a.js";import"./useZoomAwareAnimation-B7M_5HOt.js";import"./omit-jywvAdqw.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-D-Zbnddv.js";import"./Curve-BgvaLGn2.js";import"./step-UzISgoqo.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DmZGkAsl.js";import"./Dot-CuEZkW3K.js";import"./Symbols-DM0zu1E3.js";import"./symbol-DyY9f8Ag.js";import"./getUniqPayload-B-EtvY5i.js";import"./uniqBy-v1dLxggi.js";import"./iteratee-7DQqZJl2.js";import"./Cross-BNxgBJux.js";import"./Sector-BR9OQWRw.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
