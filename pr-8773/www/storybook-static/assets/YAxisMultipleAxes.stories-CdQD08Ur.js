import{R as t}from"./iframe-CoXXScKc.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C4TKE4J7.js";import{R as l}from"./zIndexSlice-Cd71rQ2A.js";import{C as x}from"./ComposedChart-CH_9K9PW.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Dpd_t1pH.js";import{L as a}from"./Line-CgsTDF5h.js";import{X as c}from"./XAxis-CLkJDHB9.js";import{T as g}from"./Tooltip-CTcEMq43.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-mMlTeIs7.js";import"./get-DkFe6FfX.js";import"./Label-DuTJgyU1.js";import"./Text-DMeQECjC.js";import"./ZIndexLayer-Cz0ImfHo.js";import"./index-Dzpv6kHT.js";import"./index-JsvlmvwK.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dr0YPOVb.js";import"./redux-toolkit.esm-BjNPb5fh.js";import"./axisSelectors-JgWzIfOm.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BFrzwQHZ.js";import"./tags-1ets24TJ.js";import"./Layer-BXlcqCGy.js";import"./types-b4EMdgGg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-oS_nNS2u.js";import"./index-DNH_Arg_.js";import"./index-BbsSzQf1.js";import"./RechartsWrapper-CIBBtM6I.js";import"./index-hX3Sxj26.js";import"./fillDefinitions-D8leVp0s.js";import"./CartesianChart-B0YOR4N4.js";import"./chartDataContext-m1fYpPf4.js";import"./CategoricalChart-VaNJx4HI.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C8MRTf1u.js";import"./Rectangle-C6vJFr_F.js";import"./useAnimationId-DDcXu4E_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-By8yW9od.js";import"./tooltipContext-B0mopAV0.js";import"./ErrorBarContext-DnIqINNa.js";import"./activeStyles-C__rs36w.js";import"./SetGraphicalItem-DDXzO4PZ.js";import"./getZIndexFromUnknown-DN1lOGF0.js";import"./useEffectiveDataKey-gc0Q2CfW.js";import"./Curve-hRu4vViC.js";import"./step-BDuMS7oY.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CfUr147y.js";import"./Dot-Bqqs89Bf.js";import"./Symbols-DajlezTa.js";import"./symbol-cSt-55sZ.js";import"./useIsDotOffScreen-DzxCZmE6.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-szhRN9bO.js";import"./Sector-B5u7RiFb.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Mt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Mt as __namedExportsOrder,Kt as default};
