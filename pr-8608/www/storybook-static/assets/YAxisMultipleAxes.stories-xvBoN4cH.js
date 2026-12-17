import{R as t}from"./iframe-l25xA_-Q.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CgJAv6An.js";import{R as l}from"./zIndexSlice-DJs9DZNb.js";import{C as x}from"./ComposedChart-DEOu3Kx8.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Cru5cB0a.js";import{L as a}from"./Line-DnKh0mAD.js";import{X as c}from"./XAxis-BgFpB8C_.js";import{T as g}from"./Tooltip-dkNmT6Vl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9ppjGXT.js";import"./get-DkFe6FfX.js";import"./Label-B2JfdqQ4.js";import"./Text-B7Zh-jnW.js";import"./ZIndexLayer-Brg8baS6.js";import"./index-B63a9zC6.js";import"./index-Dkz29XxM.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CRl2OgMo.js";import"./redux-toolkit.esm-B-ty8LzY.js";import"./axisSelectors-BdX5h_6K.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BTl06NAI.js";import"./tags-1ets24TJ.js";import"./Layer-BTKKQllw.js";import"./types-DGciVoIG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-1SMqkP4B.js";import"./index-D_VKHUi1.js";import"./index-CdaL8ncn.js";import"./RechartsWrapper-RLsDUIUB.js";import"./index-BrmzQ4Qj.js";import"./fillDefinitions-BMX_xVYv.js";import"./CartesianChart-D71nIOnh.js";import"./chartDataContext-DysbXwxM.js";import"./CategoricalChart-BKySSQmv.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D-IcUvbx.js";import"./Rectangle-IkXxJMq_.js";import"./useAnimationId-C9cVYVIX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CkepyH_t.js";import"./tooltipContext-DFXknVFm.js";import"./ErrorBarContext-qkfxyG9y.js";import"./activeStyles-CCbPGDhH.js";import"./SetGraphicalItem-BZEiu7l3.js";import"./getZIndexFromUnknown-vMc1khQp.js";import"./useEffectiveDataKey-DSz1yUNk.js";import"./getMaxDotSize-CErGnpfH.js";import"./Curve-5ulxLA78.js";import"./step-DWP2FplN.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BiFcNyj_.js";import"./Dot-a6E9kAbn.js";import"./Symbols-L8HsEYFO.js";import"./symbol-DAvGlOoB.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B6U2v1Vc.js";import"./Sector-ENPjrih9.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
